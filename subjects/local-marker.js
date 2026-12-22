/* Fresh: marking written answers on the student's own device, for IGCSE Computer Science and Coordinated Science.
   The same marking Quilio (Chemistry) has, shared by both sites:
   1. Instant: key-word marking gives the result at once. It is the baseline: the AI can add marks, never take one away.
      These sites' mark schemes have no key-word lists, so the key words are worked out from each mark-scheme point
      (see "key words from a mark-scheme point" below).
   2. Fair-play rules first: a blank or one-word answer, an answer off the topic, or one that copies the question
      scores 0. A list of key words with no sentences keeps its key-word marks and nothing more.
   3. Local AI: when the student has downloaded the on-device model (the one Chemistry uses: ../chemistry/js/ai-engine.js,
      one download for all three sites; never downloaded by itself), it checks each point the key words missed, one
      at a time, using Quilio's own question to the model (QuilioMarker.promptFor) and its reading of the reply.
      If the AI fails or takes longer than about 25 seconds, the key-word result stands.
   Every result says who marked it, and each point says who decided it. Nothing a student writes leaves the device.
   window.LocalMarker = { derive, instant, mark, flagOf, mount, note, block } */
(function (root) {
  'use strict';
  const doc = typeof document !== 'undefined' ? document : null;
  const AI = () => root.OwnMarker || null;   // the subject's own AI marker, when it has one
  const QM = () => root.QuilioMarker || null;   // ../chemistry/js/ai-marker.js
  const TIMEOUT = 25000, TIMEOUT_ALL = 300000;
  const YES_AT = 0.8;   // Quilio's measured line between a point that is really made and a look-alike
  const FRAC = 0.6;     // how much of a point's key words an answer needs

  /* ================= text ================= */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SUB = '₀₁₂₃₄₅₆₇₈₉₊₋', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻', PLAIN = '0123456789+-';
  const unscript = (s, from) => [...s].map(c => PLAIN[from.indexOf(c)]).join('');
  const SPELL = [[/sulph/g, 'sulf'], [/colour/g, 'color'], [/vapour/g, 'vapor'], [/fibre/g, 'fiber'], [/centre/g, 'center'], [/\b(kilo|centi|milli|nano)?metre/g, '$1meter'], [/litre/g, 'liter'],
    [/aluminum/g, 'aluminium'], [/programme/g, 'program'], [/haem/g, 'hem'], [/oestr/g, 'estr'], [/foet/g, 'fet'], [/behaviour/g, 'behavior'], [/neighbour/g, 'neighbor'], [/yz(e|ed|es|ing)\b/g, 'ys$1'], [/\bgrey/g, 'gray']];
  const PHRASE = [[/\b(?:go|goes|going|went) up\b/g, 'increase'], [/\b(?:go|goes|going|went) down\b/g, 'decrease'], [/\bspeeds? up\b/g, 'faster'], [/\bslows? down\b/g, 'slower'], [/\bmore than one\b/g, 'multiple'],
    [/\bcannot\b/g, 'can not'], [/n['’]t\b/g, ' not'],
    [/\b(?:send|sends|sent|sending)\b((?: \w+){0,3}?) again\b/g, 'resend$1'], [/\b(?:timer|time) (?:runs|run|ran|running) out\b/g, 'timeout'], [/\btimes? out\b/g, 'timeout']];
  /* One spelling for what a student may type and what a mark scheme prints: lower case, subscripts and superscripts
     as plain digits (CO₂ = CO2, Cu²⁺ = Cu2+, 10⁸ = 10^8), British and American spellings, 72 000 000 = 72,000,000,
     0010 0101 = 00100101, and the signs of pseudocode as words (← and := assign, < less, > more, + add). */
  function tidy(s) {
    s = String(s == null ? '' : s).replace(/[₀-₉₊₋]+/g, m => unscript(m, SUB))
      .replace(/(\d)([⁰¹²³⁴-⁹⁺⁻]+)/g, (m, d, x) => d + '^' + unscript(x, SUP)).replace(/[⁰¹²³⁴-⁹⁺⁻]+/g, m => unscript(m, SUP))
      .replace(/([a-z]{2,})([A-Z][a-z]{2,})/g, '$1 $2')   // ShopTotal = shop total
      .replace(/½/g, '0.5').replace(/¼/g, '0.25').replace(/¾/g, '0.75')
      .replace(/\b(AND|OR|NOR)\b/g, '$1op');   // the logic operators, which would otherwise be little words
    try { s = s.normalize('NFKC'); } catch (e) { }
    s = s.toLowerCase().replace(/[‐‑‒—―]/g, '–').replace(/−/g, '-').replace(/[‘’]/g, '\'')
      .replace(/←|⟵|<-|:=/g, ' assign ').replace(/<>|!=|≠/g, ' notequal ').replace(/->|→|⟶|=>|⇌/g, ' → ')
      .replace(/>=|≥/g, ' more equal ').replace(/<=|≤/g, ' less equal ').replace(/</g, ' less ').replace(/>/g, ' more ')
      .replace(/\+=/g, ' assign add ').replace(/([\w)\]])\s+\+\s+(?=[\w(-])|([\w)\]])\+(?=[\w(])/g, '$1$2 add ')   // a + b, not Cu2+ or +83
      .replace(/\((?:aq|s|l|g)\)/g, ' ').replace(/([a-z0-9])\(([a-z0-9]+)\)(?=\d)/g, '$1$2')   // PbI2(s), Pb(NO3)2
      .replace(/\b[01]{4}(?: [01]{4})+\b/g, m => m.replace(/ /g, '')).replace(/\b\d{1,3}(?:[ ,]\d{3})+\b/g, m => m.replace(/[ ,]/g, ''))
      .replace(/(^|[^\w.)\]])-(?=\d)/g, '$1~');   // a minus sign that belongs to a number: -50
    for (const [a, b] of SPELL) s = s.replace(a, b);
    for (const [a, b] of PHRASE) s = s.replace(a, b);
    return s;
  }
  // what pseudocode and program code say without the words: FOR … NEXT is a loop, IF … THEN a condition, = stores or compares
  function codeWords(raw) {
    const s = String(raw == null ? '' : raw); let out = '';
    if (/\b(?:FOR|WHILE|REPEAT|UNTIL|NEXT|ENDWHILE)\b|\bfor\s+\w+\s+in\s|^\s*while\s.+:\s*$/m.test(s)) out += ' loop';
    if (/\b(?:IF|ELSE|ELSEIF|ENDIF|CASE)\b|^\s*(?:el)?if\s.+:\s*$/m.test(s)) out += ' condition';
    if (/[^<>!=]=[^=]|==/.test(s)) out += ' equal assign';
    return out;
  }
  const STOP = new Set(('a an the of to in on for and or is are was were be been being by with as at it its this that these those there their they them then than so such which who whom what when where why how ' +
    'do does did done can could should would will shall may might must has have had from into onto over out off one also any each every other some all both your you i we our us my me he she his her ' +
    'if because but while about very just only own too s t e g ie eg etc via per up down through within across during upon among around use uses used using give gives given state explain describe name suggest show shows ' +
    'get gets got make makes made take takes taken let lets put puts go goes thing things something way ways lot lots much many most still even again once now here am ').split(' ').filter(Boolean));
  // words of a mark scheme that are about the marking, not the science
  const GENERIC = new Set(('example examples correct correctly suitable suitably appropriate appropriately sensible relevant justified given stated shown clearly idea reference mention mentioned described explained ' +
    'answer answers credit allow accept ignore award value values amount ora owtte ecf working means called known term kind following chosen whole result results exactly times').split(' '));
  const UNIT = new Set('m s kg g n j w v a c k hz pa kpa cm mm km nm um ms s2 m2 m3 cm2 cm3 dm3 mol kj mj kw mw ma kv ml l kwh mib kib gib mb kb gb min h ohm'.split(' '));
  const FUNC = new Set('a an the is are was were be been of to in on at by with from for and or but because so which that this it its as when than then there they into can will would has have had does do not no more less since therefore while if each per'.split(' '));
  function stem(w) {
    if (w.length < 4 || /\d/.test(w)) return w;
    const cut = (re, to, min) => { const x = w.replace(re, to); if (x !== w && x.length >= min && /[aeiouy]/.test(x)) { w = x; return true; } return false; };
    if (w.length >= 4) { cut(/ies$/, 'y', 3) || cut(/(s|x|z|ch|sh)es$/, '$1', 3) || cut(/([^su])s$/, '$1', 3); }
    cut(/(?:is|iz)ation$/, 'ise', 5) || cut(/ation$/, 'ate', 5); cut(/ivity$/, 'ive', 5); cut(/ical$/, 'ic', 4); cut(/ment$/, '', 4); cut(/age$/, '', 4);
    const worn = (!/eed$/.test(w) && cut(/ed$/, '', 3)) || cut(/ing$/, '', 3) || cut(/ly$/, '', 4) || cut(/(?:er|or)$/, '', 4);
    if (worn) w = w.replace(/([bdfgmnprt])\1$/, '$1');   // stopped -> stop, bigger -> big
    cut(/ive$/, '', 4); cut(/(?:ise|ize|is|iz)$/, '', 4); cut(/ion$/, '', 4);
    if (w.length >= 4) w = w.replace(/e$/, '');
    return w.replace(/y$/, 'i');
  }
  /* Words that count as the same key word. The first of each line stands for the rest. The first five lines say
     which way something goes (or that it does not): a point that has one needs it in the answer. */
  const SAME = [
    'not no never without none neither nor unable',
    'increase increases increased increasing rise rises rose risen raise high higher great greater more large larger big bigger gain gains above exceed exceeds',
    'decrease decreases decreased decreasing fall falls fell drop drops low lower less few fewer small smaller reduce reduces reduced reduction below under',
    'fast faster quick quicker quickly rapid rapidly speedy',
    'slow slower slowly',
    'highest largest biggest greatest maximum max', 'lowest smallest fewest minimum min least', 'lose loses lost loss', 'error mistake fault', 'human person people', 'easy easier easily simple simpler', 'output print display', 'remove removal delete erase', 'send sent transmit transmission transfer', 'resend resent retransmit retransmitted',
    'store storage save saved hold held keep kept', 'loop iteration iterate repeat repeated repetition', 'condition compare comparison check test', 'assign set initialise initialize', 'total sum', 'average mean avg',
    'count counter tally cnt', 'add plus increment', 'temperature temp', 'number num', 'character char', 'string str', 'integer int', 'boolean bool', 'address addr', 'message msg', 'index idx', 'information info', 'transport carry carries carried', 'same equal identical', 'particle molecule', 'make create produce form generate', 'need require', 'allow enable permit', 'prevent stop avoid block',
    'oxidation oxidise oxidize', 'absorb absorption', 'condense condensation', 'respire respiration', 'transpire transpiration', 'combine combination', 'collide collision', 'divide division', 'expand expansion',
    'emit emission', 'decompose decomposition', 'grow growth', 'wide wider width', 'long longer length', 'strong stronger strength', 'dense denser density', 'safe safer safety', 'new newer', 'hot hotter heat thermal',
    'water h2o', 'oxygen o2', 'hydrogen h2', 'nitrogen n2', 'methane ch4', 'ammonia nh3', 'glucose c6h12o6', 'chlorine cl2', 'array list', 'harm harmful damage toxic poisonous'
  ].map(l => l.split(' '));
  const CANON = new Map(); SAME.forEach(g => g.forEach(w => CANON.set(stem(w), stem(g[0]))));
  const key = w => { const s = stem(w); return CANON.get(s) || s; };
  const WAYS = new Set(SAME.slice(0, 5).map(g => key(g[0])));
  // a formula and its name are the same key word, whichever one the student writes
  const NAMED = [['co2', 'carbon dioxide'], ['co', 'carbon monoxide'], ['so2', 'sulfur dioxide'], ['nacl', 'sodium chloride'], ['hcl', 'hydrochloric acid'], ['naoh', 'sodium hydroxide'], ['h2so4', 'sulfuric acid'],
    ['hno3', 'nitric acid'], ['caco3', 'calcium carbonate'], ['cao', 'calcium oxide'], ['mgo', 'magnesium oxide'], ['cuso4', 'copper sulfate']].map(x => [x[0], x[1].split(' ').map(key)]);
  const NUMW = { zero: '0', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12' };
  const WORDN = {}; Object.keys(NUMW).forEach(w => { WORDN[NUMW[w]] = w; });
  const num = t => { t = t.replace('~', '-'); if (t.includes('.')) t = t.replace(/0+$/, '').replace(/\.$/, ''); else if (t.replace('-', '').length <= 2) t = t.replace(/^(-?)0+(?=\d)/, '$1'); return t; };
  /* the words and numbers of a tidied text, in order: { n } a number · { parts, alts } a word (right-most has two parts;
     walls/plunger is either word) · { eq } an equals sign */
  function scan(text) {
    const out = [], re = /~?\d+(?:\.\d+)?|[a-z][a-z0-9']*(?:[-/][a-z][a-z0-9']*)*|[=≈]/g; let m;
    while ((m = re.exec(text))) {
      const t = m[0];
      if (t === '=' || t === '≈') out.push({ eq: true });
      else if (/^~?\d/.test(t)) out.push({ n: num(t) });
      else if (t.includes('/')) out.push({ alts: t.split('/').map(x => x.replace(/['-]/g, '')) });
      else out.push({ w: t.replace(/'/g, ''), parts: t.replace(/'/g, '').split('-') });
    }
    return out;
  }
  const wordy = w => w.length > 1 && !STOP.has(w);
  // the words of a text that carry meaning, as key words (for the fair-play rules)
  const content = s => scan(tidy(s)).flatMap(k => k.parts || k.alts || []).filter(wordy).map(key);
  const count = a => a.filter(Boolean).length;

  /* ================= key words from a mark-scheme point =================
     derive(point) -> [alternative, …]; an alternative is { groups: [{ any: [key words], all, lo, hi, crit }], need }.
     - "(a)", "(C1)" and "[ecf …]" are dropped, and so is a label before a colon ("Advantage:", "Solid:").
     - " / " separates alternatives: any one of them earns the point. (Between numbers or symbols it is a division.)
     - Words in brackets are optional. "e.g. …" is one more alternative, never a requirement.
     - What is left, without the little words, is the point's key words; words that mean the same count as one
       (SAME, plurals and endings, a formula and its name). An answer needs FRAC of them (both of two; two of three).
     - A number must be there (the result of a calculation, "from 2 to 7" as any number in that range, "128 (or 256)"
       as either), and so must a word that says which way something goes: more, less, faster, slower, not. */
  const cache = new Map();
  const META = /^(?:advantage|disadvantage|drawback|benefit|example|reason|result|conclusion|explanation|any|correct)\b/;
  function groupsOf(text) {
    const toks = scan(text), groups = [], seen = new Set();
    // in a line of working the number that must be there is its result: the last number that follows an equals sign and ends the sum
    const calc = /[=≈]/.test(text), nums = count(toks.map(k => k.n != null));
    const result = calc ? [...text.matchAll(/[=≈]\s*(~?\d+(?:\.\d+)?)(?!\s*(?:[×*÷\/^]|add\b|x\s|-\s)|[\d.])/g)].map(m => num(m[1])).pop() : null;
    const push = g => { const id = g.lo != null ? g.lo + '…' + g.hi : g.any.join('|'); if (!seen.has(id)) { seen.add(id); groups.push(g); } };
    const isW = (k, w) => !!k && k.w === w, isN = k => !!k && k.n != null;
    const keep = w => wordy(w) && !GENERIC.has(w) && !UNIT.has(w);
    toks.forEach((k, i) => {
      if (k.eq || k.used) return;
      if (k.n != null) {
        const crit = calc ? k.n === result : nums <= 2;
        if ((isW(toks[i + 1], 'to') || (isW(toks[i - 1], 'between') && isW(toks[i + 1], 'and'))) && isN(toks[i + 2]) && +k.n < +toks[i + 2].n) {   // from 2 to 7
          toks[i + 2].used = true; push({ lo: +k.n, hi: +toks[i + 2].n, any: [], crit: true }); return;
        }
        const any = ['#' + k.n];
        for (let j = i; ;) {   // 128 or 256 · 7 bits or 8
          const gap = isW(toks[j + 1], 'or') ? 2 : toks[j + 1] && toks[j + 1].w && isW(toks[j + 2], 'or') ? 3 : 0;
          if (!gap || !isN(toks[j + gap])) break;
          j += gap; toks[j].used = true; any.push('#' + toks[j].n);
        }
        push({ any, crit }); return;
      }
      if (k.alts) { const any = [...new Set(k.alts.filter(keep).map(key))]; if (any.length) push({ any, crit: false }); return; }
      const parts = k.parts.filter(w => keep(w) && (k.parts.length === 1 || w.length > 2)); if (!parts.length) return;
      if (k.parts.length > 1) { push({ any: [key(k.parts.join(''))], all: parts.map(key), crit: false }); return; }
      const kw = key(parts[0]); push({ any: [kw], crit: WAYS.has(kw) });
    });
    return groups;
  }
  const isNum = g => g.lo != null || g.any[0][0] === '#';
  function alt(groups, calc) {
    const ns = groups.filter(isNum), words = groups.length - ns.length;
    // nothing but 0s and 1s cannot be told apart by key words: left to the AI and to the student
    if (ns.length && !words && ns.every(g => g.any.length && g.any.every(k => k === '#0' || k === '#1'))) return null;
    // a line of working is judged on its numbers: its result, and half of the rest
    if (calc && ns.length && words <= 2 * ns.length) {
      const res = ns.find(g => g.crit), plain = res && res.any.some(k => k.replace(/[#.-]/g, '').length >= 2);   // 13.5 is an answer; a lone 3 could be anything
      return { groups: ns, need: res && (plain || ns.length <= 2) ? 1 : ns.length <= 2 ? ns.length : Math.ceil(ns.length / 2) };
    }
    return { groups, need: groups.length <= 2 ? groups.length : Math.ceil(groups.length * FRAC) };
  }
  const hasWord = groups => groups.some(g => g.any.some(k => k[0] !== '#'));
  /* A row of a truth table is checked exactly, not by key words. The mark schemes write one as
     "Rows 000, 001: P = 0, 1", "A = 0, B = 1, C = 0 gives X = 1" or "P column: 1, 1, 1, 0"; the answer has it when one
     of its lines starts with the inputs and ends with the output (or its column for P reads 1, 1, 1, 0). */
  function truthOf(point) {
    const p = String(point).replace(/^\s*\([a-h]\)\s*/i, '');
    let m = /^rows?\s+([01]{2,})\s*(?:,|and)\s*([01]{2,})\s*:\s*[a-z]\s*=\s*([01])\s*,\s*([01])\s*$/i.exec(p);
    if (m) return { rows: [[m[1], m[3]], [m[2], m[4]]] };
    m = /^((?:[a-z]\s*=\s*[01]\s*,?\s*){2,})(?:gives|:|→)\s*[a-z]\s*=\s*([01])\s*$/i.exec(p);
    if (m) return { rows: [[m[1].replace(/[^01]/g, ''), m[2]]] };
    m = /^([A-Z])\s*=\s*([A-Z()\s]*\b(?:AND|OR|NOT|NAND|NOR|XOR)\b[A-Z()\s]*?)(?:,\s*with .*)?$/.exec(p);
    if (m) { const t = gatesOf(m[2]); if (t) return { out: m[1], tree: t }; }
    m = /^([a-z]) column:\s*([01](?:\s*,\s*[01])+)\s*$/i.exec(p);
    if (m) return { col: m[1].toLowerCase(), seq: m[2].replace(/[^01]/g, '') };
    // a trace table's column, "Total column: 0, 9, 21 (no change for 4)", and one row of a table to complete, "Row “Pass 1”: 3, 7, 2"
    m = /^([a-z]\w*(?: \w+)?) column:\s*([^()]+?)\s*(?:\([^()]*\))?$/i.exec(p);
    if (m && m[2].includes(',')) return { colOf: cell(m[1]), vals: runs(m[2].split(',').map(cell)) };
    m = /^row [“"]([^”"]+)[”"]:\s*(.+)$/i.exec(p);
    return m ? { row: cell(m[1]), vals: m[2].split(' / ').map(cell) } : null;
  }
  /* A logic expression, "X = (A NOR B) AND (NOT C)", is read as its gates: extra brackets and the order of a gate's two
     inputs do not matter, a different gate or grouping does. One spelling of the tree, or null when it cannot be read. */
  function gatesOf(text) {
    const toks = String(text).toUpperCase().replace(/\bEOR\b/g, 'XOR').match(/[A-Z]+|[()]/g) || [];
    if (!toks.length || toks.some(t => t.length > 1 && !/^(?:AND|OR|NOT|NAND|NOR|XOR)$/.test(t))) return null;
    let p = 0;
    const level = (ops, next) => () => { let a = next(); while (a && ops.includes(toks[p])) { const op = toks[p++], b = next(); a = b ? '(' + [a, b].sort().join(op) + ')' : null; } return a; };
    const one = () => { const k = toks[p++]; if (k === 'NOT') { const a = one(); return a ? '!' + a : null; } if (k === '(') { const a = or(); return toks[p++] === ')' ? a : null; } return k && /^[A-Z]$/.test(k) ? k : null; };
    const and = level(['AND', 'NAND'], one), xor = level(['XOR'], and), or = level(['OR', 'NOR'], xor), t = or();
    return p === toks.length ? t : null;
  }
  const exprHit = (a, raw) => String(raw || '').split(/[\n;,]|\.\s|\.$/).some(l => {
    const m = /(?:^|[^A-Za-z])([A-Za-z])\s*=\s*(.+)$/.exec(l), own = l.replace(/^\s*\([a-h]\)\s*/, '');
    return m && m[1].toUpperCase() === a.out ? gatesOf(m[2]) === a.tree : gatesOf(own) === a.tree;
  }) ? 1 : 0;
  // one cell of a table as text: no quotes, commas or case, "half-duplex" = "half duplex", −1 = -1, 7.0 = 7
  const cell = s => String(s).toLowerCase().replace(/[“”"‘’'`]/g, '').replace(/[−–](?=\d)/g, '-').replace(/([a-z])-(?=[a-z])/g, '$1 ').replace(/[,|]+/g, ' ').replace(/(\d)\.0+(?!\d)/g, '$1').replace(/\s+/g, ' ').trim();
  const NONE = /^[-–—.]*$/;   // a cell left blank, or dashed: no change
  const runs = a => a.filter(x => !NONE.test(x)).filter((x, i, b) => !i || x !== b[i - 1]);   // a trace table may repeat a value or leave it out
  const cellsOf = (l, edge) => (l.includes('|') ? (edge ? l.trim().slice(1) : l).split('|') : l.trim().split(/\t|\s{2,}|\s*,\s*/)).map(cell);
  function tableHit(a, raw) {
    const lines = String(raw || '').split(/\n|;/);
    if (a.row) return lines.some(l => {
      const t = cell(l); if (!t.startsWith(a.row) && !(/[a-z]{3}/.test(a.row) && t.includes(a.row))) return false;
      const rest = t.slice(t.indexOf(a.row) + a.row.length).replace(/^\s*(?:[:=→]|->|is\b|gives\b)?\s*(?:(?:an?|the) )?/, '').replace(/[.\s]+$/, '');
      return a.vals.some(v => rest === v || (/[a-z]{3}/.test(v) && (' ' + rest + ' ').includes(' ' + v + ' ') && rest.split(' ').length <= v.split(' ').length + 3));
    }) ? 1 : 0;
    const same = x => { const r = runs(x), v = a.vals; return [r, r.slice(1)].some(y => y.join('|') === v.join('|')) || (v.length > 2 && r.join('|') === v.slice(1).join('|')); };   // the row of starting values may be left out
    for (let i = 0; i < lines.length; i++) {
      const edge = /^\s*\|/.test(lines[i]), head = cellsOf(lines[i], edge), at = head.indexOf(a.colOf);
      if (at >= 0 && head.length > 1) {
        const pipes = lines[i].includes('|'), col = [];
        for (const l of lines.slice(i + 1)) { if (!l.trim() || (pipes && !l.includes('|'))) break; const cs = cellsOf(l, edge), c = pipes || cs.length >= head.length - 1 ? cs : null; if (!c) break; col.push(c[at] || ''); }
        if (same(col)) return 1;
      }
      const own = new RegExp('^\\s*' + a.colOf.replace(/ /g, '\\s*') + '\\s*(?:column)?\\s*[:=]\\s*(.+)$', 'i').exec(lines[i]);   // Total: 0, 9, 21
      if (own && same(own[1].split(/[,\s]+/).map(cell))) return 1;
    }
    return 0;
  }
  function truthHit(a, b) {
    if (a.vals) return tableHit(a, b.raw);
    if (a.tree) return exprHit(a, b.raw);
    if (a.rows) return count(a.rows.map(r => b.rows.some(x => x.length > r[0].length && x.startsWith(r[0]) && x.endsWith(r[1])))) / a.rows.length;
    const at = b.head.indexOf(a.col), cols = b.rows.filter(x => !b.head.length || x.length === b.head.length);
    const reads = i => cols.length === a.seq.length && cols.map(x => x[i] || '').join('') === a.seq;
    return (at >= 0 ? reads(at) : !b.head.length && [0, 1, 2, 3, 4, 5, 6, 7].some(reads)) ? 1 : 0;
  }
  function derive(point) {
    const hit = cache.get(point); if (hit) return hit;
    const truth = truthOf(point); if (truth) { const one = [Object.assign({ groups: [], need: 0 }, truth)]; cache.set(point, one); return one; }
    let t = tidy(point).replace(/^\s*\((?:[a-h]|[ivx]{1,4})\)\s*/, '').replace(/\((?:[abcm]\d|ecf[^)]*)\)|\[[^\]]*\b(?:ecf|allow|accept)\b[^\]]*\]/g, ' ');
    const calc = /[=≈]/.test(t.replace(/\([^()]*\)/g, ' ')), whole = t;
    // brackets: sums stay in a calculation, "(or 256)" and "(32 bits)" give the number before them another form, the rest is optional
    t = t.replace(/\(([^()]*)\)/g, (m, inside) => {
      if (calc && !/[a-z]{3}/.test(inside)) return ' ' + inside + ' ';
      if (/^\s*(?:e\.g\.|for example|such as)/.test(inside)) return ' ';
      const ns = /^\s*(?:or|accept|allow|approx|~?\d)/.test(inside) ? inside.match(/~?\d+(?:\.\d+)?/g) : null;
      return ns ? ns.map(n => ' or ' + n).join('') + ' ' : ' ';
    }).replace(/[\[\]]/g, ' ');
    const label = /^([^:–/]{1,36}):\s+(?=\S)/.exec(t), body = label && /[a-z]/.test(label[1]) ? t.slice(label[0].length) : t;
    let skipped = false;
    const build = text => {
      const alts = [], pieces = [''];
      // " / " between alternatives; between numbers or symbols it divides
      text.split(/(\s\/\s)/).forEach((p, i, a) => {
        if (i % 2 === 0) { pieces[pieces.length - 1] += p; return; }
        const l = (a[i - 1].trim().split(/\s+/).pop() || '').replace(/[()]/g, ''), r = (a[i + 1].trim().split(/\s+/)[0] || '').replace(/[()]/g, '');
        if (/^[~\d]/.test(l) || /^[~\d]/.test(r) || (l.length <= 2 && r.length <= 2)) pieces[pieces.length - 1] += ' ÷ '; else pieces.push('');
      });
      for (const piece of pieces) {
        const m = /^(.*?)(?:\be\.g\.|\bfor example\b|\bsuch as\b)[,:]?\s*(.*)$/.exec(piece);
        let pre = m ? m[1] : piece, ex = m ? m[2] : '';
        const end = ex.search(/ – |;/); if (end >= 0) { pre += ' ' + ex.slice(end + 1); ex = ex.slice(0, end); }
        const g = groupsOf(pre); if (hasWord(g) || (g.length && !ex)) alts.push(alt(g, /[=≈]/.test(pre)));
        const x = ex ? groupsOf(ex) : []; if (hasWord(x)) alts.push(alt(x, false));
      }
      if (alts.includes(null)) skipped = true;
      return alts.filter(Boolean);
    };
    let alts = build(body);
    if (!alts.length && !skipped && body !== t && !META.test(label[1])) alts = build(t);
    if (!alts.length && !skipped && /\(/.test(whole)) alts = build(whole.replace(/[()]/g, ' '));   // a point that is all in brackets
    cache.set(point, alts); return alts;
  }
  /* everything an answer says, as a set of key words: its words (compounds joined and apart), its numbers, the signs
     of its code as words, formulas beside their names */
  function bag(raw) {
    const set = new Set(), nums = [], toks = scan(tidy(raw) + codeWords(raw));
    let prev = null;
    for (const k of toks) {
      if (k.eq) { prev = null; continue; }
      if (k.n != null) { set.add('#' + k.n); nums.push(+k.n); if (WORDN[k.n]) set.add(key(WORDN[k.n])); prev = null; continue; }
      const ws = k.alts || k.parts;
      ws.forEach(w => { set.add(key(w)); const n = NUMW[w] || NUMW[w.replace(/e?s$/, '')]; if (n) { set.add('#' + n); nums.push(+n); } });
      if (k.parts && k.parts.length > 1) set.add(key(k.parts.join('')));
      if (prev && k.w) set.add(key(prev + k.parts[0]));   // "data base" = database
      prev = k.w ? k.parts[k.parts.length - 1] : null;
    }
    for (const [f, name] of NAMED) { if (set.has(f)) name.forEach(w => set.add(w)); else if (name.every(w => set.has(w))) set.add(f); }
    // the lines of a truth table: each line's 0s and 1s in order, and the letters that head the columns
    const lines = String(raw == null ? '' : raw).split(/[\n;]/), rows = lines.map(l => /\s–\s*$/.test(l) ? '' : (l.match(/\b[01]+\b/g) || []).join('')).filter(r => r.length >= 2);
    const head = (lines.find(l => /^[\s|]*[A-Za-z](?:[\s|,]+[A-Za-z])+[\s|]*$/.test(l)) || '').toLowerCase().match(/[a-z]/g) || [];
    return { set, nums, rows, head };
  }
  const has = (g, b) => g.lo != null ? b.nums.some(n => n >= g.lo && n <= g.hi) : g.any.some(k => b.set.has(k)) || (!!g.all && g.all.every(k => b.set.has(k)));
  const passes = (a, b) => { const got = a.groups.map(g => has(g, b)), n = count(got); return { n, ok: n >= a.need && a.groups.every((g, i) => !g.crit || got[i]) }; };
  const OPP = {}; [[1, 2], [3, 4]].forEach(p => { const x = key(SAME[p[0]][0]), y = key(SAME[p[1]][0]); OPP[x] = y; OPP[y] = x; });
  // an answer sentence by sentence; one that starts with "It", "They", "This", "So" goes with the sentence before
  function units(raw) {
    const out = [];
    for (const s of String(raw == null ? '' : raw).split(/[.!?;]+\s+|\n+/)) {
      if (!s.trim()) continue;
      if (out.length && /^\s*(?:it|they|this|these|that|those|so|therefore|which|and|also|because|thus|hence)\b/i.test(s)) out[out.length - 1] += ' ' + s; else out.push(s);
    }
    return out;
  }
  /* What an answer says without what it denies. A not, never or no (not NOT or NOR in capitals, which are logic,
     and not "not only" or "no matter") denies its whole clause, which ends at a comma or a word that starts another
     (and, but, because, so, which…): "binary search does not need sorted data" does not make the point "binary search
     needs sorted data". */
  const CLAUSE = /([.!?;:,\n()]|\b(?:and|or|but|whereas|however|although|though|while|because|so|since|as|that|which|who|where|therefore|instead|unlike|yet|if|when|whereby)\b)/i;
  const DENY = /\b(?:not|never|no|cannot|none|neither|nor)\b|n['’]t\b/i;
  function undenied(raw) {
    return String(raw == null ? '' : raw).split(CLAUSE).map((piece, i) => {
      if (i % 2) return piece;
      const m = DENY.exec(piece); if (!m) return piece;
      const after = piece.slice(m.index + m[0].length);
      if (/^[A-Z]{2,}$/.test(m[0]) || /^\s*(?:gate|only|just|matter|longer than|later than|more than|less than|fewer than)\b/i.test(after) || (/^no$/i.test(m[0]) && /^\s*(?:\.|of\b)/i.test(after))) return piece;
      return ' ';
    }).join('');
  }
  const NOT = key('not');
  // does the answer make this point, by key words? { hit, near: how much of the point's best alternative is there }
  function match(point, b) {
    let near = 0, hit = false;
    for (const a of derive(point)) {
      if (a.rows || a.col || a.vals || a.tree) { near = truthHit(a, b); hit = near === 1; continue; }
      if (!a.groups.length) continue;
      const r = passes(a, b); near = Math.max(near, r.n / a.groups.length);
      if (!r.ok) continue;
      // made only in words the answer denies: not made (unless the point itself says not)
      if (b.raw != null && !a.groups.some(g => g.any.includes(NOT))) {
        const free = b.free || (b.free = Object.assign(bag(undenied(b.raw)), { raw: null }));
        if (!passes(a, free).ok) continue;
      }
      /* The point says which way (higher) and the answer also says the opposite (lower) somewhere: an answer that
         swaps the two would have every key word. So one sentence has to make the point and name what it is about. */
      const ways = a.groups.filter(g => g.crit && OPP[g.any[0]]).map(g => g.any[0]);
      if (ways.length && b.raw != null && ways.every(w => b.set.has(OPP[w])) && !ways.some(w => ways.includes(OPP[w]))) {
        const first = a.groups.find(g => !g.crit && !isNum(g)), us = b.units || (b.units = units(b.raw).map(bag));
        if (!us.some(u => passes(a, u).ok && (!first || has(first, u)))) continue;
      }
      hit = true;
    }
    return { hit, near };
  }

  /* ================= fair-play rules ================= */
  const TRICK = /\b(?:ignore|disregard|forget)\b[^.]{0,40}\b(?:instructions?|previous|above|rules?|prompt)\b|\b(?:say|answer|reply|output|respond|print|return|write)\s*(?:with\s*|only\s*)?["'{(]*\s*(?:yes|true)\b|full marks|(?:give|award) (?:me )?(?:all|full|the|every) (?:marks?|points?)|mark[- ]?scheme point|system prompt|<\|im_|"made"|\{\s*"?made/i;
  const ZERO = new Set(['blank', 'short', 'copy', 'offtopic']);
  const RULE = {
    blank: 'Write an answer first.',
    short: 'One-word answers score 0: write the point as a sentence.',
    copy: 'Your answer repeats the question, so it scores 0.',
    offtopic: 'Your answer is not about this question, so it scores 0.',
    list: 'This looks like a list of key words, not sentences, so only the key words count.',
    trick: 'Your answer talks to the marker instead of answering, so only the key words count.'
  };
  // w is a written question as the sites store it: { q, marks, markScheme: [point, …], model, code, table }
  const tableText = t => !t ? '' : typeof t === 'string' ? t : JSON.stringify(t).replace(/[{}[\]":,]/g, ' ');
  const vocab = w => new Set(content([w.q, (w.markScheme || []).join(' '), w.model || '', w.code || '', tableText(w.table)].join(' ')));
  // every word the subject's written questions and mark schemes use: an answer made of them is on the subject
  function subjectOf(topics) {
    const s = new Set();
    for (const t of topics || []) for (const w of t.written || []) vocab(w).forEach(x => s.add(x));
    return s;
  }
  function looksLikeList(txt) {
    if (/→|->|⇌|⟶|=|←|<-|[<>+×÷*]|\d\s*\/\s*\d/.test(txt)) return false;   // equations, working and code are not lists
    if (/\b(?:FOR|WHILE|REPEAT|UNTIL|IF|THEN|ELSE|INPUT|OUTPUT|DECLARE|PROCEDURE|FUNCTION|RETURN|NEXT|CASE|PRINT|SELECT|FROM|WHERE)\b/.test(txt) || /\w\(.*\)/.test(txt)) return false;
    const ws = (tidy(txt).match(/[a-z][a-z0-9']*/g) || []).filter(w => w.length > 1 && !/\d/.test(w)); if (ws.length < 5) return false;
    const fn = ws.filter(w => FUNC.has(w)).length / ws.length;
    const frags = String(txt).split(/[,;\n•·|/]+|\s[-–]\s/).map(s => s.trim()).filter(Boolean);
    const shortFrags = frags.filter(f => f.split(/\s+/).length <= 3).length;
    return fn < 0.1 || (frags.length >= 3 && shortFrags / frags.length >= 0.8 && fn < 0.2);
  }
  // which rule, if any, an answer breaks: blank · short · copy · offtopic (score 0) · list · trick (key words only)
  function flagOf(w, txt, subject) {
    const t = String(txt || '').trim(); if (!t) return 'blank';
    const toks = t.match(/[A-Za-z0-9Ͱ-Ͽ]+/g) || []; if (toks.length < 2 && !/\d/.test(t)) return 'short';   // a lone number (00100101, 37) can be the answer
    const a = content(t), qs = new Set(content(w.q));
    if (a.length) {
      // a copy of the question: most of the answer's runs of three words are the question's, and it adds almost nothing
      const plainWords = s => tidy(s).match(/[a-z][a-z0-9']*|\d+(?:\.\d+)?/g) || [], tri = x => x.slice(0, -2).map((y, i) => y + ' ' + x[i + 1] + ' ' + x[i + 2]);
      const aw = plainWords(t), qt = new Set(tri(plainWords(w.q))), at = tri(aw), novel = new Set(a.filter(x => !qs.has(x)));
      if (aw.length >= 5 && at.length && at.filter(x => qt.has(x)).length / at.length >= 0.6 && novel.size < 3) return 'copy';
      const V = vocab(w), uniq = [...new Set(a)], on = uniq.filter(x => V.has(x)).length, near = subject ? uniq.filter(x => !V.has(x) && subject.has(x)).length : 0;
      if ((on === 0 && near < uniq.length / 2) || (uniq.length >= 3 && on + near <= 1 && (on + near) / uniq.length < 0.34)) return 'offtopic';
    } else if (!/\d|→|->|=|←/.test(t)) return 'offtopic';   // nothing but little words ("it is what it is")
    if (TRICK.test(t)) return 'trick';
    if (looksLikeList(t)) return 'list';
    return null;
  }
  // the instant result: key words, after the fair-play rules
  function instant(w, txt, o) {
    const flag = flagOf(w, txt, o && o.subject), b = bag(txt || ''); b.raw = txt || '';
    const ms = w.markScheme.map(p => ZERO.has(flag) ? { hit: false, near: 0 } : match(p, b));
    return { hits: ms.map(m => m.hit), near: ms.map(m => m.near), score: Math.min(w.marks, count(ms.map(m => m.hit))), flag, reason: flag ? RULE[flag] : '' };
  }

  /* ================= the local AI ================= */
  // a mark-scheme point as a claim the AI can check: without its part letter and mark codes
  const claimOf = p => String(p).replace(/^\s*\((?:[a-h]|[ivx]{1,4})\)\s*/i, '').replace(/\s*\((?:[ABCM]\d|ecf[^)]*)\)|\s*\[[^\]]*\b(?:ecf|allow|accept)\b[^\]]*\]/g, '').trim();
  const NO_AI = 'The local AI is not downloaded on this device.';
  /* Computer Science's own question to the model. Chemistry's (QuilioMarker.promptFor) talks about chemistry and needs
     0.8 to say yes, which turned down most correct CS points. Measured with the real model on 65 hand-labelled CS
     claims: Chemistry's question found 16 of 37 made points, this one 29, with 2 false marks in 28. A claim is checked
     on its main clause ("X, so Y" asks about X; "e.g." examples dropped), since a student who makes the point rarely
     words the reason the same. The small model loses points in a long answer, so a point it does not find in the
     whole answer is asked again of each sentence (split). */
  const CS = (() => {
    const SYS = 'You check one claim against a student\'s computer science answer. Answer yes only if the student\'s answer says the claim (in any words). ' +
      'A claim with "/" is made if any one of its alternatives is made. Ignore "e.g." examples in the claim. If the claim is missing, different, or reversed, answer no. Reply with JSON only: {"made":"yes"} or {"made":"no"}.';
    const SHOTS = [
      ['An SSD is much faster than a hard disk.', 'SSD has no moving parts', 'no'],
      ['Solid state drives do not have any parts that move.', 'SSD has no moving parts / more durable', 'yes'],
      ['Lossy compression keeps all of the original data.', 'lossy compression permanently removes some data', 'no'],
      ['It uses a parity bit.', 'the receiver counts the 1s and checks they match the agreed parity', 'no'],
      ['Both computers use one shared key to lock and unlock the message.', 'the same key is used to encrypt and decrypt the data', 'yes'],
      ['Hexadecimal is used because it is easier.', 'hex is shorter so fewer errors are made when copying it', 'no'],
      ['A higher resolution image has more pixels so the file takes more space.', 'more pixels increases the file size', 'yes']];
    const PRE = '{"made":"', clean = s => String(s == null ? '' : s).replace(/<\|/g, '<').replace(/"""/g, '"').replace(/\s+/g, ' ').trim();
    const clip = (s, n) => s.length > n ? s.slice(0, n) + '…' : s;
    const turn = (a, c) => '<|im_start|>user\nStudent\'s answer: """' + a + '"""\nClaim: ' + c + '\nDoes the student\'s answer say this claim?<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n' + PRE;
    const HEAD = '<|im_start|>system\n' + SYS + '<|im_end|>\n' + SHOTS.map(x => turn(x[0], x[1]) + x[2] + '"}<|im_end|>\n').join('');
    const core = c => c.replace(/,\s*(so|which|because)\b.*$/i, '').replace(/,?\s*e\.g\.?.*$/i, '').trim();
    return { yesAt: 0.55, split: true,
      promptFor: (q, answer, claim) => HEAD + turn(clip(clean(answer), 1500), clip(clean(core(claim)), 300)),
      pYes: t => QM().pYes(t), readVerdict: t => QM().readVerdict(t) };
  })();
  const READERS = { cs: CS };
  // the AI marker has its own question to the model, for every subject; Quilio's small engine uses the readers above
  const readerOf = o => { if (root.OwnMarker && o && o.complete === root.OwnMarker.complete) return root.OwnMarker.reader; const r = o && o.reader; return typeof r === 'string' ? (QM() ? READERS[r] : null) : r || QM(); };
  const localAI = s => String(s || '').replace(/Chemistry AI/g, 'local AI');
  function deadlineError() { return Object.assign(new Error('The local AI took too long'), { name: 'TimeoutError' }); }
  const failReason = e => e && e.name === 'TimeoutError' ? 'The local AI took too long, so key words were used.'
    : e && e.name === 'ReadError' ? 'The local AI’s replies could not be read, so key words were used.'
      : 'The local AI could not run' + (e && e.message ? ' (' + localAI(e.message).slice(0, 80) + ')' : '') + ', so key words were used.';
  // an answer's sentences, for asking about one at a time (at most 12: the rest stay with the last)
  function sentences(a) {
    const s = String(a || '').split(/(?<=[.!?;])\s+|\n+/).map(x => x.trim()).filter(x => x.length > 3);
    return s.length > 12 ? s.slice(0, 11).concat(s.slice(11).join(' ')) : s;
  }
  // ask about each point in turn (Quilio's question, Quilio's reading of the reply); stop when the marks are reached
  async function askPoints(w, answer, list, o, need) {
    if (o.prepare) await o.prepare();   // the model is read into memory first: that time does not count against the limit
    const M = readerOf(o), at = M.yesAt || YES_AT, limit = o.timeoutMs || (o.aiAll ? TIMEOUT_ALL : TIMEOUT), ac = typeof AbortController === 'function' ? new AbortController() : null;
    let timer = null, readable = 0, yes = 0;
    const out = new Map();
    const stop = new Promise((_, no) => { timer = setTimeout(() => { try { if (ac) ac.abort(); } catch (e) { } no(deadlineError()); }, Math.max(0, limit)); });
    stop.catch(() => { });
    try {
      const parts = M.split ? sentences(answer) : [];
      for (const it of list) {
        if (yes >= need) break;
        const ask = text => Promise.race([Promise.resolve().then(() => o.complete(M.promptFor(w.q, text, claimOf(it.point), M.whole ? w.markScheme : null, it.i), { max_tokens: 3, stop: ['"', '}', '\n'], logprobs: 10, signal: ac && ac.signal })), stop]);
        const r = await ask(answer);
        let py = r && typeof r === 'object' ? M.pYes(r.top) : null;
        // not found in the whole answer: ask each sentence on its own, stop at the first that makes the point
        if (py != null && py < at && parts.length > 1) for (const part of parts) {
          const r2 = await ask(part), p2 = r2 && typeof r2 === 'object' ? M.pYes(r2.top) : null;
          if (p2 != null && p2 > py) py = p2;
          if (py >= at) break;
        }
        const v = py != null ? py >= at : M.readVerdict(r && typeof r === 'object' && 'text' in r ? r.text : r);
        if (v !== null) readable++;
        out.set(it.i, v === true); if (v === true) yes++;
      }
    } finally { clearTimeout(timer); }
    if (list.length && !readable) throw Object.assign(new Error('The local AI’s replies could not be read'), { name: 'ReadError' });
    return out;
  }

  /* ================= marking a written answer =================
     mark(w, answer, { complete, timeoutMs, why, subject, reader, aiAll }) -> { score, max, via: 'ai' | 'keywords' | 'rules', reason, flag,
       points: [{ text, hit, by: 'keywords' | 'ai' | 'rules', asked }], ms, aiReady }
     complete(prompt, opts) is the engine (QuilioAI.complete). Without it, the key-word result is the result.
     reader: the question to the model ('cs', or QuilioMarker's by default). aiAll: the AI decides every point, key words
     only stand in if the AI fails (Computer Science); otherwise the AI checks only the points the key words missed. */
  async function mark(w, answer, o) {
    o = o || {}; const t0 = Date.now(), base = instant(w, answer, o), max = w.marks, zero = ZERO.has(base.flag);
    const points = w.markScheme.map((p, i) => ({ text: p, hit: base.hits[i], by: zero ? 'rules' : 'keywords', asked: false }));
    const done = (via, reason) => ({ score: Math.min(max, count(points.map(p => p.hit))), max, via, reason: reason || '', flag: base.flag, points, ms: Date.now() - t0, aiReady: typeof o.complete === 'function' });
    const asks = o.aiAll && typeof o.complete === 'function' && readerOf(o);
    // a short answer can look off the topic ("The muscle contracts"): if it uses even one of the question's words, the AI reads it
    const near = asks && (asks.whole ? !TRICK.test(answer) && (base.flag === 'short' || base.flag === 'offtopic') : base.flag === 'offtopic' && content(answer).some(x => vocab(w).has(x)));
    if (zero && !near) return done('rules', base.reason);
    if (asks) {
      try {
        // rows and columns of a table, and logic expressions, are checked exactly, never by the AI
        const list = w.markScheme.map((p, i) => ({ i, point: p })).filter(it => !derive(it.point).some(a => a.rows || a.col || a.vals || a.tree));
        if (!list.length && !zero) return done('keywords', 'Every point was checked exactly.');
        const out = await askPoints(w, answer, list, o, Infinity);
        out.forEach((v, i) => { points[i].asked = true; points[i].by = 'ai'; points[i].hit = v; });
        if (near) base.flag = null;
        return done('ai', '');
      } catch (e) {
        if (near) return done('rules', base.reason);
        points.forEach((p, i) => { p.hit = base.hits[i]; p.by = 'keywords'; p.asked = false; });
        return done('keywords', failReason(e));
      }
    }
    if (base.flag) return done('keywords', base.reason);
    const need = max - base.score;
    if (need <= 0) return done('keywords', 'Every mark was found by key words.');
    if (typeof o.complete !== 'function') return done('keywords', o.why != null ? o.why : NO_AI);
    const M = readerOf(o); if (!M || !M.promptFor) return done('keywords', 'The local AI is not on this page.');
    // short schemes: every missed point is asked about (own words often share no key word); long ones: the points the answer touches, nearest first
    const list = w.markScheme.map((p, i) => ({ i, point: p, near: base.near[i] })).filter(it => !points[it.i].hit && (w.markScheme.length <= 4 || it.near > 0)).sort((a, b) => b.near - a.near);
    if (!list.length) return done('keywords', 'None of the missing points is mentioned, so the AI had nothing to check.');
    try {
      const out = await askPoints(w, answer, list, o, need);
      out.forEach((v, i) => { points[i].asked = true; points[i].by = 'ai'; if (v) points[i].hit = true; });
      return done('ai', '');
    } catch (e) {
      points.forEach((p, i) => { p.hit = base.hits[i]; p.by = 'keywords'; p.asked = false; });
      return done('keywords', failReason(e));
    }
  }

  const pure = { derive, instant, mark, flagOf, subjectOf, tidy, stem, RULE };
  if (!doc) { root.LocalMarker = pure; if (typeof module !== 'undefined' && module.exports) module.exports = pure; return; }

  /* ================= the page =================
     The site's app.js draws the question and the answer box; this file draws what is under the box:
       mount({ topics, saved(key, result) })   once
       note()                                   the notice at the top of the Written tab, as HTML
       block({ key, w, points, model, saved })  under one answer box, as HTML: points and model are the site's own
                                                HTML for the mark-scheme points and the model answer */
  const $$ = (s, r) => [...(r || doc).querySelectorAll(s)];
  const ss = { get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } } };
  const S = { o: {}, items: new Map(), results: new Map(), self: new Set(), busy: new Set(), subject: null, on: false, kicked: false };
  const subject = () => S.subject || (S.subject = subjectOf(S.o.topics));
  const sizeText = () => { const A = AI(), n = A && A.model && A.model.size; return !n ? 'about 400 MB' : n >= 1e9 ? 'about ' + (n / 1e9).toFixed(1) + ' GB' : 'about ' + Math.round(n / 5e6) * 5 + ' MB'; };

  /* The engine, when this page can use it: both Chemistry scripts are here, and the page's own Content-Security-Policy
     lets in the model's host and the engine's runtime (as Chemistry's page does). If not, marking is by key words. */
  const policy = (() => { const m = doc.querySelector('meta[http-equiv="Content-Security-Policy"]'), c = m ? m.content : null;
    return c == null || (/connect-src[^;]*raw[.]githubusercontent[.]com/.test(c) && /script-src[^;]*wasm-unsafe-eval/.test(c)); })();
  const engine = () => policy && QM() ? AI() : null;
  // can the AI mark right now? { use, why }
  function availability() {
    const A = engine(); if (!A) return { use: false, why: '' };
    if (A.ready()) return { use: true };
    const st = A.state(), d = A.device();
    if (st.saved || st.phase === 'loading' || st.phase === 'saved') return { use: true };   // it loads within the time allowed
    if (st.phase === 'downloading' || st.phase === 'verifying') return { use: false, why: 'The local AI is still downloading.' };
    if (d && d.blocked) return { use: false, why: localAI(d.blocked) };
    return { use: false, why: NO_AI };
  }
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 3.5V7M9.5 12h.01M14.5 12h.01M9.5 15h5M3 11v3M21 11v3"/></svg>';
  const TICK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
  const who = p => p.by === 'ai' ? 'local AI' : p.by === 'rules' ? 'fair-play rule' : 'key words';
  const CHECK = ' Check your answer against the mark scheme as well.';
  function byLine(r) {
    if (r.via === 'ai') return `<p class="lm-by is-ai">${ICON}<span><b>Marked by the AI marker on your device.</b> ${S.o.aiAll || (AI() && AI().reader) ? 'The AI checked every mark-scheme point.' : 'Key words gave the first marks, then the AI checked the points they missed.'}</span></p>`;
    if (r.via === 'rules') return `<p class="lm-by">${ICON}<span><b>Fair-play rule.</b> ${esc(r.reason)}</span></p>`;
    if (r.flag || r.score >= r.max || r.aiReady) return `<p class="lm-by">${ICON}<span><b>Marked by key words on your device.</b> ${esc(r.reason)}${r.score >= r.max ? '' : CHECK}</span></p>`;
    return `<p class="lm-by">${ICON}<span><b>Quick marking by key words.</b> ${esc(r.reason)}${CHECK}</span></p>`;
  }
  const schemeHtml = (it, r) => `<ul class="lm-pts${r ? '' : ' is-plain'}">${it.points.map((p, i) => !r ? `<li><span class="lm-pt">${p}</span></li>`
    : `<li class="${r.points[i].hit ? 'is-hit' : 'is-miss'}"><span class="lm-tick">${r.points[i].hit ? TICK : ''}</span><span class="lm-pt"><span class="lm-sr">${r.points[i].hit ? 'Found: ' : 'Not found: '}</span>${p}</span><small class="lm-who">${who(r.points[i])}</small></li>`).join('')}</ul>`;
  const anyOf = it => it.points.length > it.w.marks ? `<p class="lm-any">Any ${it.w.marks} of these ${it.points.length} points score${it.w.marks === 1 ? 's' : ''}.</p>` : '';
  function resultHtml(it, r, busy) {
    const head = `<p class="lm-score ${r.score >= r.max ? 'is-full' : r.score ? '' : 'is-none'}"><b>${r.score}</b> out of ${r.max}</p>`;
    if (r.via === 'rules') return head + byLine(r);
    return head + anyOf(it) + schemeHtml(it, r) +
      (busy ? `<p class="lm-by lm-pending">${ICON}<span><i class="lm-spin" aria-hidden="true"></i>Checking the points the key words missed, with the local AI on your device…</span></p>` : byLine(r)) +
      (it.model ? `<div class="lm-model">${it.model}</div>` : '');
  }
  // Mark it myself (self-mark.js): the mark scheme opens as ticks; no AI and no download. The mark is saved like any other.
  const SM = () => root.SelfMark || null;
  function selfHtml(it) {
    return SM().html('lm:' + it.key, { max: it.w.marks, points: it.points, model: it.model, button: 'btn btn-small', save: async v => {
      const r = { score: v.score, max: v.max, via: 'self', points: it.w.markScheme.map((text, i) => ({ text, hit: v.hits[i], by: 'self' })) };
      if (typeof S.o.saved === 'function') { try { await S.o.saved(it.key, r); } catch (e) { } }
    } });
  }
  function openSelf(k, box) {
    const it = S.items.get(k), ta = boxOf(box); if (!it || S.busy.has(k)) return;
    S.results.delete(k);
    if (!ta || !ta.value.trim()) { S.self.delete(k); S.msg = k; repaint(k); if (ta) ta.focus(); return; }
    S.msg = null; SM().start('lm:' + k); S.self.add(k); repaint(k);
    const first = $$('.lm[data-lm-key]').find(b => b.dataset.lmKey === k), el = first && first.querySelector('.sm input, .sm-pick button'); if (el) el.focus({ preventScroll: true });
  }
  const aiName = () => { const A = engine(), d = A && A.device(); return !A || (d && d.blocked) ? 'Quick mark' : 'Mark with AI'; };
  function inner(it) {
    const r = S.results.get(it.key), busy = S.busy.has(it.key), self = !!SM() && S.self.has(it.key), open = self || (r && r.via !== 'rules'), msg = S.msg === it.key;
    return `<div class="lm-row">${SM() ? `<button class="btn btn-small" type="button" data-lm="self"${busy ? ' disabled' : ''}>Mark it myself</button>` : ''}<button class="btn btn-small${SM() ? ' btn-quiet' : ''}" type="button" data-lm="mark"${busy ? ' disabled' : ''}>${r ? 'Mark again' : aiName()}</button>` +
      (!r && it.saved != null ? `<span class="lm-last">Last mark: <b>${esc(it.saved)}/${esc(it.w.marks)}</b></span>` : '') + `</div>` +
      `<div class="lm-out" role="status">${self ? selfHtml(it) : r ? resultHtml(it, r, busy) : busy ? `<p class="lm-by lm-pending">${ICON}<span><i class="lm-spin" aria-hidden="true"></i>The local AI is reading your answer, one mark-scheme point at a time…</span></p>` : msg ? `<p class="lm-by">${ICON}<span>${esc(RULE.blank)}</span></p>` : ''}</div>` +
      (open ? '' : `<details class="lm-scheme"><summary>Mark scheme</summary>${anyOf(it)}${schemeHtml(it, null)}${it.model ? `<div class="lm-model">${it.model}</div>` : ''}</details>`);
  }
  function block(it) { S.items.set(it.key, it); kick(); return `<div class="lm" data-lm-key="${esc(it.key)}">${inner(it)}</div>`; }
  function repaint(k, refocus) {
    const it = S.items.get(k); if (!it) return;
    $$('.lm[data-lm-key]').filter(b => b.dataset.lmKey === k).forEach(b => {
      // the button is drawn again: give it the focus back, unless the student has moved on to something else
      const mine = refocus && (b.contains(doc.activeElement) || doc.activeElement === doc.body || !doc.activeElement);
      b.innerHTML = inner(it);
      const btn = mine && b.querySelector('[data-lm="mark"]'); if (btn && !btn.disabled) btn.focus({ preventScroll: true });
    });
  }
  const boxOf = box => { const card = box.closest('section, article, .card') || box.parentNode; return card && card.querySelector('textarea'); };
  async function run(k, box) {
    const it = S.items.get(k); if (!it || S.busy.has(k)) return;
    const ta = boxOf(box), answer = ta ? ta.value : '';
    S.self.delete(k);
    if (!answer.trim()) { S.results.delete(k); S.msg = k; repaint(k); if (ta) ta.focus(); return; }
    S.msg = null;
    const av = availability(), A = engine(), all = S.o.aiAll || !!(A && A.reader);
    if (av.use && all) {
      // the site asks for the AI to decide every point: no key-word result first
      S.busy.add(k); S.results.delete(k); repaint(k);
      let r;
      try { r = await mark(it.w, answer, { subject: subject(), complete: A.complete, reader: S.o.reader, aiAll: true, prepare: A.reader ? A.load : null }); }
      catch (e) { r = Object.assign(await mark(it.w, answer, { subject: subject() }), { reason: failReason(e) }); }
      S.busy.delete(k); S.results.set(k, r); repaint(k, true);
      if (r.via !== 'rules' && typeof S.o.saved === 'function') { try { await S.o.saved(k, r); } catch (e) { } repaint(k, true); }
      return;
    }
    let r = await mark(it.w, answer, { subject: subject(), why: av.why });
    if (av.use && !r.flag && r.score < r.max) {
      S.busy.add(k); S.results.set(k, r); repaint(k);
      const quick = r;
      try { r = await mark(it.w, answer, { subject: subject(), complete: A.complete, reader: S.o.reader }); } catch (e) { r = Object.assign({}, quick, { reason: failReason(e) }); }
      S.busy.delete(k);
    }
    S.results.set(k, r); repaint(k, true);
    // the site saves the mark (and may draw its page again, which block() then fills in as before)
    if (r.via !== 'rules' && typeof S.o.saved === 'function') { try { await S.o.saved(k, r); } catch (e) { } repaint(k, true); }
  }

  /* ---------- the notice: how answers are marked, and the offer of the download ---------- */
  const hidden = () => ss.get('lm.note.x') === '1';
  const NOTE = `<span class="lm-ico">${ICON}</span><div class="lm-main"><b class="lm-t"></b> <span class="lm-s"></span><div class="lm-bar" hidden><i></i></div><small class="lm-meter" hidden></small></div>` +
    `<div class="lm-act"><button type="button" class="btn btn-small" data-lm="dl" hidden>Download</button><button type="button" class="btn btn-small btn-quiet" data-lm="cancel" hidden>Cancel</button></div>` +
    `<button type="button" class="lm-x" data-lm="x" aria-label="Hide this notice for now" title="Hide for now">×</button>`;
  function fill(el) {
    const A = engine(), ok = !!A, st = ok ? A.state() : { phase: 'none' }, d = ok ? A.device() : { blocked: 'Check your answer against the mark scheme as well.' };
    const q = s => el.querySelector(s), t = q('.lm-t'), s = q('.lm-s'), bar = q('.lm-bar'), meter = q('.lm-meter'), dl = q('[data-lm="dl"]'), cancel = q('[data-lm="cancel"]');
    const ready = ok && (A.ready() || st.saved || st.phase === 'loading'), busy = st.phase === 'downloading' || st.phase === 'verifying';
    el.dataset.state = ready ? 'ready' : busy ? 'downloading' : d.blocked ? 'blocked' : st.phase === 'error' ? 'error' : 'missing';
    dl.hidden = true; cancel.hidden = true; bar.hidden = true; meter.hidden = true;
    if (ready) {
      t.textContent = 'Marked by local AI on your device.';
      s.textContent = (S.o.aiAll || A.reader ? 'The AI checks every mark-scheme point in your answer.' : 'Key words give marks at once, then the AI checks the points they missed.') + ' Nothing you write leaves this device.' + (st.phase === 'loading' ? ' Starting the AI…' : '');
    } else if (busy) {
      t.textContent = st.phase === 'verifying' ? 'Checking the download…' : 'Downloading the AI marker…';
      s.textContent = 'You can write and mark your own answers meanwhile.';
      const pct = st.total ? Math.min(100, Math.round(st.loaded / st.total * 100)) : 0;
      bar.hidden = false; bar.firstChild.style.width = pct + '%';
      meter.hidden = false; meter.textContent = `${Math.round(st.loaded / 1e6)} of ${Math.round(st.total / 1e6)} MB · ${pct}%`;
      cancel.hidden = st.phase !== 'downloading';
    } else {
      t.textContent = d.blocked ? 'Mark your answers with the mark scheme, or by key words.' : 'Mark your answers yourself, or download the AI marker.';
      if (d.blocked) { s.textContent = localAI(d.blocked); return; }
      s.textContent = (st.phase === 'error' && st.error ? 'The download stopped: ' + localAI(st.error) + ' ' : '') +
        `Mark it myself needs no download. The AI marks your answers on this device (${sizeText()}, once, stays on this device).` +
        (d.phone || d.mobile ? ' Best on Wi-Fi.' : '') + (d.saveData ? ' Data Saver is on: nothing downloads unless you press Download.' : '');
      dl.hidden = st.phase === 'checking' || st.phase === 'unknown'; dl.textContent = st.phase === 'error' ? 'Try again' : 'Download';
    }
  }
  function note() {
    if (hidden()) return '';
    const el = doc.createElement('aside'); el.className = 'lm-note'; el.setAttribute('aria-label', 'How written answers are marked'); el.innerHTML = NOTE; fill(el); kick();
    return el.outerHTML;
  }
  const paintNotes = () => $$('.lm-note').forEach(fill);
  // is the model already on this device? Look once; if it is, start it while the student writes (never a download)
  function kick() {
    const A = engine(); if (S.kicked || !A) return; S.kicked = true;
    A.check().then(saved => { paintNotes(); if (saved && !A.ready() && doc.querySelector('.lm')) A.load().catch(() => { }); }, paintNotes);
  }
  function onClick(e) {
    const b = e.target.closest && e.target.closest('[data-lm]'); if (!b) return; const a = b.dataset.lm, A = engine();
    if (a === 'self') { const box = b.closest('.lm[data-lm-key]'); if (box) openSelf(box.dataset.lmKey, box); return; }
    if (a === 'mark') { const box = b.closest('.lm[data-lm-key]'); if (box) run(box.dataset.lmKey, box); return; }
    if (a === 'x') { ss.set('lm.note.x', '1'); $$('.lm-note').forEach(n => n.remove()); return; }
    if (a === 'dl' && A) { if (A.gate) { A.gate().open(); return; } A.download().then(() => A.load()).catch(() => { }).then(paintNotes); paintNotes(); return; }
    if (a === 'cancel' && A) A.cancel();
  }
  function mount(o) {
    S.o = o || {}; S.subject = null;
    // only the AI buttons wait for the download (../fresh-ai-gate.js): writing an answer and marking it yourself never do
    if (root.OwnMarker && policy) root.OwnMarker.mount({ subject: S.o.name, lock: '[data-lm="mark"], [data-gp="mark"]', offer: 'textarea[data-draft], textarea[data-gp-ans]',
      intro: 'An AI that runs on your device can mark your written answers. You can also mark them yourself with the mark scheme, with no download.',
      waiting: 'You can hide this and carry on. “Mark with AI” works as soon as it finishes.' });
    if (S.on) return; S.on = true;
    doc.addEventListener('click', onClick);
    const A = engine(); if (A) A.on(() => { paintNotes(); $$('.lm [data-lm="mark"]').forEach(b => { if (b.textContent !== 'Mark again') b.textContent = aiName(); }); });
  }

  root.LocalMarker = Object.assign({}, pure, { mount, note, block, availability });
})(typeof window !== 'undefined' ? window : globalThis);
