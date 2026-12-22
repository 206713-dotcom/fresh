/* Blueprint marker: marks a written answer on the device by matching it against the mark-scheme points.
   Each point is split into its alternatives ("/", ";", "(accept …)", "e.g. …", short "or" lists). An alternative is
   met when enough of its key words appear in the answer: words are compared after spelling is made British, word
   endings are trimmed and synonyms are grouped (strong ~ strength, cheap ~ low cost, rust ~ corrode …), with a small
   allowance for typing slips. A key word that the answer negates ("not strong") does not count. The score is the number
   of points met, up to the marks for the question. It is a guide: the student can change any tick.
   DTMarker.mark(answer, scheme, marks, question?) → { score, max, points: [{ text, hit, alt, why }], spans: [[start, end]] } */
(function (root) {
  'use strict';
  const STOP = new Set(('a an the of to and or in on for with by is are was were be been being it its this that these those as at from into onto can could will would should may might ' +
    'which so their there they them than then also more most very use used using uses make makes made because when where how what why does do did has have had about such ' +
    'eg ie etc i e g one two three any each other some its it\'s your you we our who whom whose if but up out over under per via both either well just only same way ways next another together through all taken shown many times several linked reason reasons stated context explained must should need needs ' +
    'marks accept allow award credit reference ref idea ideas point points answer answers suitable named name named give given example examples description described ' +
    'explanation explain explains describe valid relevant appropriate correct correctly likely typically usually often example e.g between every stay stays staying still while whilst').split(/\s+/));
  // words that carry little meaning on their own: they count half
  const WEAK = new Set(('modification modifications improvement improvements change changes number part parts product products item items thing things piece pieces good better best easy easier easily get gets lot lots type types kind form shape amount level ' +
    'apply applied applying put puts add adds added adding place placed placing give gives giving show shows showing help helps provide provides ensure ensures mean means material materials').split(' '));
  const NEG = new Set(['not', 'no', 'never', 'cannot', 'cant', 'isnt', 'doesnt', 'dont', 'wont', 'wouldnt', 'shouldnt', 'arent', 'without', 'nor', 'neither', 'unable']);
  const SPELL = { color: 'colour', colors: 'colours', colored: 'coloured', aluminum: 'aluminium', mold: 'mould', molds: 'moulds', molding: 'moulding', molded: 'moulded', fiber: 'fibre', fibers: 'fibres', center: 'centre', centers: 'centres', gray: 'grey', meter: 'metre', meters: 'metres', millimeter: 'millimetre', millimeters: 'millimetres', labor: 'labour', favor: 'favour', analyze: 'analyse', analyzed: 'analysed', organize: 'organise', minimize: 'minimise', maximize: 'maximise', optimize: 'optimise', galvanized: 'galvanised', anodized: 'anodised', oxidize: 'oxidise', oxidized: 'oxidised', vulcanized: 'vulcanised', plow: 'plough', tire: 'tyre', tires: 'tyres', mm: 'millimetre', cm: 'centimetre', degrees: 'degree', '°': 'degree', '°c': 'degree' };
  // phrases (after spelling) that stand for one idea; written with single spaces
  const PHRASES = [
    ['hard wearing', 'durable'], ['long lasting', 'durable'], ['wear resistant', 'durable'], ['resists wear', 'durable'], ['resistant to wear', 'durable'], ['lasts a long time', 'durable'], ['lasts longer', 'durable'],
    ['low cost', 'cheap'], ['less expensive', 'cheap'], ['not expensive', 'cheap'], ['cost effective', 'cheap'], ['costs less', 'cheap'], ['lower cost', 'cheap'], ['low price', 'cheap'],
    ['high cost', 'expensive'], ['more expensive', 'expensive'], ['costs more', 'expensive'],
    ['low density', 'light'], ['light weight', 'light'], ['high density', 'heavy'],
    ['water resistant', 'waterproof'], ['water proof', 'waterproof'], ['moisture resistant', 'waterproof'], ['resists water', 'waterproof'], ['resistant to water', 'waterproof'], ['keeps water out', 'waterproof'], ['resists moisture', 'waterproof'],
    ['non toxic', 'nontoxic'], ['not toxic', 'nontoxic'], ['not poisonous', 'nontoxic'], ['food safe', 'nontoxic'],
    ['computer aided design', 'cad'], ['computer aided manufacture', 'cam'], ['computer aided manufacturing', 'cam'], ['computer numerical control', 'cnc'], ['computer numerically controlled', 'cnc'],
    ['quality control', 'qc'], ['quality assurance', 'qa'], ['just in time', 'jit'],
    ['one off', 'oneoff'], ['custom made', 'oneoff'], ['made to order', 'oneoff'], ['bespoke', 'oneoff'],
    ['mass produced', 'mass production'], ['batch produced', 'batch production'],
    ['thermo plastic', 'thermoplastic'], ['thermo plastics', 'thermoplastic'], ['thermo polymer', 'thermoplastic'], ['thermosetting plastic', 'thermoset'], ['thermosetting polymer', 'thermoset'], ['thermoset plastic', 'thermoset'], ['thermosetting', 'thermoset'],
    ['re heated', 'reheat'], ['heated again', 'reheat'], ['re shaped', 'reshape'], ['shaped again', 'reshape'], ['re formed', 'reshape'], ['re moulded', 'reshape'],
    ['contains iron', 'ferrous'], ['contain iron', 'ferrous'], ['no iron', 'nonferrous'], ['non ferrous', 'nonferrous'], ['not ferrous', 'nonferrous'],
    ['personal protective equipment', 'ppe'], ['safety goggles', 'goggles'], ['safety glasses', 'goggles'], ['eye protection', 'goggles'],
    ['eco friendly', 'environment'], ['environmentally friendly', 'environment'], ['better for the environment', 'environment'],
    ['easy to clean', 'hygienic'], ['wipe clean', 'hygienic'],
    ['fit for purpose', 'function'], ['does its job', 'function'],
    ['smaller amount', 'reduce'], ['less waste', 'reduce waste'], ['cuts down', 'reduce'],
    ['at right angles', 'perpendicular'], ['round a corner', 'perpendicular'], ['take apart', 'dismantle'], ['taken apart', 'dismantle'], ['taking apart', 'dismantle'], ['flat pack', 'flatpack'], ['cross grained', 'perpendicular'], ['crossways', 'perpendicular'], ['criss cross', 'perpendicular'], ['alternate directions', 'perpendicular'], ['right angle', 'perpendicular'], ['90 degree', 'perpendicular'], ['90 degrees', 'perpendicular'],
    ['right angles', 'perpendicular'],
    ['turn off', 'stop'], ['turned off', 'stop'], ['turns off', 'stop'], ['switch off', 'stop'], ['switched off', 'stop'], ['switches off', 'stop'],
    ['face shield', 'face visor'], ['full face shield', 'face visor'],
    ['fall out', 'loose'], ['falls out', 'loose'], ['come out', 'loose'], ['comes out', 'loose'], ['come loose', 'loose'], ['comes loose', 'loose'],
    ['corrosion resistant', 'noncorrode'], ['resistant to corrosion', 'noncorrode'], ['resists corrosion', 'noncorrode'], ['rust resistant', 'noncorrode'], ['rust proof', 'noncorrode'], ['not rust', 'noncorrode'], ['not corrode', 'noncorrode'], ['never rust', 'noncorrode'], ['not tarnish', 'noncorrode'],
    ['easy to work', 'workable'], ['easy to cut', 'workable'], ['easy to shape', 'workable'], ['easy to machine', 'workable'], ['easily worked', 'workable'], ['easily cut', 'workable'], ['works well', 'workable'], ['machines well', 'workable'],
    ['make money', 'profit'], ['makes money', 'profit'], ['more money', 'profit'], ['buy again', 'repeat sales'], ['buy a new one', 'repeat sales'], ['buy new ones', 'repeat sales'], ['buy another', 'repeat sales'],
    ['will not', 'not'], ['does not', 'not'], ['do not', 'not'], ['is not', 'not'], ['are not', 'not'], ['can not', 'not'],
  ].map(([p, r]) => [p.split(' '), r.split(' ')]).sort((a, b) => b[0].length - a[0].length);
  // groups of words with the same meaning in a mark scheme; the first word names the group
  const GROUPS = [
    'strong strength strengths stronger strongest sturdy robust',
    'tough toughness tougher shatterproof',
    'hard hardness harder hardest',
    'durable durability',
    'cheap cheaper cheapest inexpensive affordable economical',
    'expensive costly pricey',
    'light lighter lightest lightweight',
    'heavy heavier heaviest weight weighty dense',
    'rigid rigidity stiff stiffer stiffness inflexible',
    'flexible flexibility flex flexes bendy pliable bend bends bent',
    'waterproof impermeable watertight',
    'corrode corrodes corrosion corroded corrosive rust rusts rusting rusted oxidise oxidises oxidation tarnish tarnishes',
    'stable stability',
    'warp warps warping warped twist twisting',
    'safe safety safer safely',
    'hazard hazards hazardous dangerous danger unsafe risk risks risky',
    'injury injuries injure injured hurt harm harmful',
    'quick quicker quickest quickly fast faster fastest rapid rapidly speed speedy',
    'slow slower slowly',
    'recycle recycles recycled recycling recyclable',
    'reuse reused reusable reusing',
    'environment environmental sustainable sustainability',
    'join joins joined joining joint joints fix fixes fixed fixing fasten fastens fastened attach attached connect connects connected assemble assembled',
    'glue glues glued adhesive adhesives bond bonds bonded bonding',
    'cut cuts cutting',
    'shape shapes shaped shaping form forms formed forming',
    'mould moulds moulded moulding',
    'heat heats heated heating hot warm warmed warming reheat reheats reheated reheating',
    'reshape reshapes reshaped reshaping remould remoulds remoulded remoulding reform reformed',
    'dismantle dismantled dismantling disassemble disassembled disassembly apart separate separated separable',
    'judgement judgment overall conclusion conclude therefore outweigh outweighs',
    'cool cools cooled cooling cold colder',
    'melt melts melted melting molten',
    'soft softer softest soften softens softened',
    'brittle brittleness snap snaps shatter shatters crack cracks cracking fracture fractures',
    'accurate accurately accuracy precise precisely precision exact exactly',
    'consistent consistently consistency identical uniform repeatable',
    'user users customer customers consumer consumers client clients buyer buyers',
    'ergonomic ergonomics ergonomically comfortable comfort comfortably',
    'aesthetic aesthetics aesthetically appearance attractive appealing visual visually',
    'function functions functional functionality purpose',
    'size sizes dimension dimensions',
    'reduce reduces reduced reducing reduction decrease decreases lower lowers lowered fewer',
    'increase increases increased increasing greater higher raise raises',
    'prevent prevents prevented preventing stop stops stopped stopping avoid avoids keep keeps remove removes removed eliminate eliminates resist resists withstand withstands',
    'water moisture damp wet',
    'protect protects protected protecting protection protective shield',
    'finish finishes finished finishing coat coating coated surface surfaces',
    'labour workers worker staff workforce employees',
    'waste wastage scrap offcut offcuts',
    'energy electricity power',
    'plastic plastics polymer polymers',
    'wood woods wooden timber timbers',
    'metal metals metallic',
    'child children kid kids toddler toddlers',
    'large larger largest big bigger biggest',
    'small smaller smallest tiny little',
    'thick thicker thickness', 'thin thinner thinness',
    'smooth smoother smoothly smoothness',
    'stain stains stained staining discolour discolours discoloured discolouration',
    'splinter splinters splintering splintered',
    'grain grains grained',
    'layer layers layered ply plies veneer veneers laminate laminates laminated lamination',
    'tannic tannin tannins',
    'toxic poisonous poison toxins',
    'nontoxic',
    'quality',
    'check checks checked checking inspect inspects inspected inspection test tests tested testing',
    'measure measures measured measuring measurement measurements',
    'mark marking marked marker markers',
    'clamp clamps clamped clamping vice',
    'drill drills drilled drilling',
    'guard guards guarded',
    'goggles',
    'repeat repeats repeated repetitive',
    'time timescale',
    'shrink shrinks shrinkage shrinking contract contracts contraction',
    'expand expands expansion expanding swell swells swelling',
    'conduct conducts conductor conductive conductivity',
    'insulate insulates insulator insulating insulation',
    'friction rubbing',
    'lubricate lubricates lubricated lubrication lubricant oil oiled oiling grease greased',
    'motion movement move moves moving',
    'force forces load loads loading',
    'efficient efficiency efficiently',
    'cost costs',
    'profit profits profitable money income revenue sales sell sells selling',
    'flute flutes fluted fluting wavy corrugated corrugation corrugations ridged ridges',
    'weakness weaknesses problem problems fault faults flaw flaws',
    'shiny shine shines glossy gloss lustre lustrous polished bright',
    'glove gloves gauntlet gauntlets',
    'visor visors',
    'hollow hollows dip dips',
    'workable workability machinable',
    'noncorrode rustproof',
  ].map(g => g.split(' '));
  const SYN = new Map(); GROUPS.forEach(g => g.forEach(w => { if (!SYN.has(w)) SYN.set(w, g[0]); }));

  function stem(w) {
    if (/^\d/.test(w) || w.length <= 3) return w;
    let s = w;
    if (/ies$/.test(s) && s.length > 4) s = s.slice(0, -3) + 'y';
    else if (/sses$/.test(s)) s = s.slice(0, -2);
    else if (/(?<![su])s$/.test(s) && s.length > 3 && !KEEP_S.has(s)) s = s.slice(0, -1);
    if (/ied$/.test(s) && s.length > 4) s = s.slice(0, -3) + 'y';
    else if (/ing$/.test(s) && s.length > 5) s = s.slice(0, -3);
    else if (/ed$/.test(s) && s.length > 4) s = s.slice(0, -2);
    if (/ly$/.test(s) && s.length > 5) s = s.slice(0, -2);
    if (/([b-df-hj-np-tv-z])\1$/.test(s) && !/(ll|ss|zz)$/.test(s)) s = s.slice(0, -1);   // cutt → cut, but keep "drill"
    if (/[^aeiou]e$/.test(s) && s.length > 3) s = s.slice(0, -1);   // judge ~ judged, measure ~ measured
    return s;
  }
  const KEEP_S = new Set('bias gas canvas atlas alias chassis axis basis analysis thesis lens plus status focus process stress glass brass gloss'.split(' '));
  const canon = w => SYN.get(w) || SYN.get(stem(w)) || stem(w);

  // words of a text with their positions; spelling made British, punctuation dropped, phrases joined
  function words(text) {
    const out = [], re = /[A-Za-z0-9°]+(?:[.:'’][A-Za-z0-9]+)*/g; let m;
    const src = String(text || '');
    while ((m = re.exec(src))) {
      let w = m[0].toLowerCase().replace(/[’']/g, '');
      if (/^\d+(\.\d+)?°c?$/.test(w)) { out.push({ w: w.replace(/°c?$/, ''), s: m.index, e: m.index + m[0].length }); out.push({ w: 'degree', s: m.index, e: m.index + m[0].length }); continue; }
      w = SPELL[w] || w;
      if (/nt$/.test(w) && NEG.has(w)) w = 'not';
      out.push({ w, s: m.index, e: m.index + m[0].length });
    }
    // join phrases, twice, so a phrase made of a phrase ("does not" + "rust") is found too
    const join = list => {
      const res = []; let changed = false;
      for (let i = 0; i < list.length;) {
        let hit = null;
        for (const [p, r] of PHRASES) { if (p.length > list.length - i) continue; let ok = true; for (let k = 0; k < p.length; k++) if (list[i + k].w !== p[k]) { ok = false; break; } if (ok) { hit = [p, r]; break; } }
        if (hit) { const s = list[i].s, e = list[i + hit[0].length - 1].e; hit[1].forEach(w => res.push({ w, s, e })); i += hit[0].length; changed = true; }
        else { res.push(list[i]); i++; }
      }
      return { res, changed };
    };
    let r = join(out); if (r.changed) r = join(r.res);
    return r.res;
  }
  // the key words of a scheme alternative: canonical forms with a weight
  function terms(text) {
    const seen = new Map(), src = String(text || ''), cut = src.search(/\swith\s/i);
    const take = (part, k) => {
      for (const t of words(part)) {
        if (STOP.has(t.w) || NEG.has(t.w) || (t.w.length < 2 && !/[0-9]/.test(t.w))) continue;
        const c = canon(t.w); if (!c || STOP.has(c)) continue;
        const weak = !/^\d/.test(c) && (WEAK.has(t.w) || WEAK.has(c));
        if (!seen.has(c)) seen.set(c, { c, weak, w: k * (/^\d/.test(c) ? 1.5 : weak ? 0.5 : 1) });
      }
    };
    if (cut > 0) { take(src.slice(0, cut), 1); take(src.slice(cut), 0.5); } else take(src, 1);
    return [...seen.values()];
  }
  function lev(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const cur = [i]; let best = i; for (let j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < best) best = cur[j]; } if (best > max) return max + 1; prev = cur; }
    return prev[b.length];
  }
  function same(a, b) {
    if (a === b) return true;
    if (/^\d/.test(a) || /^\d/.test(b)) return false;
    const n = Math.min(a.length, b.length); let k = 0; while (k < n && a[k] === b[k]) k++;
    if (k >= 5 && k >= n - 2) return true;                               // protect ~ protection, durable ~ durability
    const L = Math.min(a.length, b.length); if (L >= 5) return lev(a, b, L >= 9 ? 2 : 1) <= (L >= 9 ? 2 : 1);   // small typing slips
    return false;
  }
  // the answer, read once: canonical words with positions and whether a "not" governs them
  function readAnswer(text) {
    const ws = words(text), out = []; let neg = 0;
    for (const t of ws) {
      if (NEG.has(t.w)) { neg = 3; continue; }
      if (/^(but|and|so|because|however|although|which|while)$/.test(t.w)) neg = 0;
      if (STOP.has(t.w)) { if (neg) neg--; continue; }
      out.push({ c: canon(t.w), raw: stem(t.w), s: t.s, e: t.e, neg: neg > 0 }); if (neg) neg--;
    }
    return out;
  }
  const LABEL = /^(?:advantages?|disadvantages?|benefits?|drawbacks?|problems?|positives?|negatives?|strengths?|weakness(?:es)?|for|against|balance|judgements?|judgments?|conclusions?|evaluation|reasons?|links?|linked|property|properties|physical|working|aesthetics?|social|economic|environmental|moral|cultural|first|second|third|one|two|three|points?|stages?|steps?|examples?|applications?|functions?|safety|sustainability|materials?|process(?:es)?|methods?|tools?|finish(?:es)?|components?|tests?)\b[\w ,()'’-]{0,32}:\s+/i;
  const nWords = s => s.trim().split(/\s+/).filter(Boolean).length;
  // the alternatives of one scheme point
  function alternatives(point) {
    // a leading label such as "Advantage:" or "Negative or balance:" is not something the student must write
    let p = String(point || '').replace(/\s+/g, ' ').trim().replace(LABEL, '');
    const alts = [];
    p = p.replace(/([0-9])\s*\/\s*([0-9])/g, '$1 per $2');   // 36 / 12 is a sum, not two choices
    p = p.replace(/\((?:do )?not accept[^)]*\)|\b(?:do )?not accept\b[^;.]*|\breject\b[^;.]*|\(\s*\d+\s*marks?\s*\)|\[\s*\d+\s*\]|\bmax(?:imum)?\s*\d+\b/gi, ' ');
    p = p.replace(/\(([^)]*)\)/g, (m, inner) => { inner.replace(/^\s*(?:accept|allow|or|e\.?g\.?|i\.?e\.?)\s*/i, '').split(/\s*\/\s*|\s*;\s*|,\s*|\s+or\s+/i).forEach(x => { if (x.trim()) alts.push(x.trim()); }); return ' '; });
    const eg = /\b(?:e\.?g\.?|for example|such as|like)\b[:,]?\s*(.+)$/i.exec(p);
    if (eg) { eg[1].split(/\s*\/\s*|\s*;\s*|,\s*|\s+or\s+|\s+and\s+/i).forEach(x => { if (x.trim()) alts.push(x.trim()); }); p = p.slice(0, eg.index); }
    const top = p.split(/\s*\/\s*|\s*;\s*|\s+OR\s+/).map(x => x.trim()).filter(Boolean);
    top.forEach(x => {
      // "A, B, or C" and short "A or B" lists are alternatives; a long sentence with "or" in it is read whole
      const parts = /,\s*or\s+/i.test(x) ? x.split(/,\s*(?:or\s+)?|\s+or\s+/i) : x.split(/\s+or\s+/i);
      if (parts.length > 1 && (/,\s*or\s+/i.test(x) || parts.every(y => y.split(' ').length <= 4))) { parts.forEach(y => alts.unshift(y)); alts.push(x); } else alts.unshift(x);
      // "cheap and widely available", "repeat sales, profit, jobs": either item earns the point
      const list = x.split(/\s*,\s*(?:and\s+|or\s+)?|\s+and\s+/i).map(y => y.trim()).filter(Boolean);
      if (list.length > 1 && list.length <= 5 && nWords(x) <= 12 && list.every(y => nWords(y) <= 4)) list.forEach(y => alts.push(y));
      // "Corrosion resistant, so it does not rust": the property on its own
      const so = /^(.+?),\s*(?:so|which means|meaning)\s+/i.exec(x); if (so && nWords(so[1]) <= 3) alts.push(so[1]);
      // a long point: each clause that carries at least two key words
      if (terms(x).length >= 7) x.split(/\s*[,:]\s*|\s+(?:and|so|which|because|giving|while)\s+/i).forEach(y => { if (terms(y).length >= 2 && y.trim() !== x) alts.push(y.trim()); });
    });
    if (top.length > 1) alts.push(p);   // the point read whole, too
    return [...new Set(alts.map(a => a.trim()).filter(a => terms(a).length))];
  }
  function meet(alt, ans, asked) {
    const T = terms(alt); if (!T.length) return null;
    // words the question already uses ("mild steel", "the toy") need not be repeated: missing them costs nothing
    const own = asked ? T.filter(t => !asked.has(t.c)) : T, opt = own.length ? t => asked && asked.has(t.c) : () => false;
    const hasNeg = words(alt).some(t => NEG.has(t.w));
    let got = 0, tot = 0, strong = false; const used = [];
    for (const t of T) {
      const hit = ans.find(a => (hasNeg || !a.neg) && (same(a.c, t.c) || same(a.raw, t.c)));
      if (hit) { got += t.w; tot += t.w; used.push(hit); if (!t.weak) strong = true; } else if (!opt(t)) tot += t.w;
    }
    // weak words alone ("the product") never earn a point
    if (!tot || !strong) return null;
    const n = own.length || T.length, need = n <= 2 ? 0.66 : n <= 4 ? 0.5 : 0.42;
    return got / tot >= need - 1e-9 ? { ratio: got / tot, used } : null;
  }

  function mark(answer, scheme, marks, question) {
    const asked = question ? new Set(terms(question).map(t => t.c)) : null;
    const ans = readAnswer(answer), list = (scheme || []).map(String), max = marks || list.length;
    const points = list.map(text => {
      let best = null, alt = '';
      for (const a of alternatives(text)) { const r = meet(a, ans, asked); if (r && (!best || r.ratio > best.ratio)) { best = r; alt = a; } }
      return { text, hit: !!best, alt, spans: best ? best.used.map(u => [u.s, u.e]) : [] };
    });
    const score = Math.min(max, points.filter(p => p.hit).length);
    const spans = points.flatMap(p => p.spans).sort((a, b) => a[0] - b[0]);
    return { score, max, points, spans };
  }
  // the answer as HTML with the words that earned marks highlighted
  function highlight(answer, spans) {
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const src = String(answer || ''); let out = '', at = 0;
    const merged = []; for (const [s, e] of spans) { const l = merged[merged.length - 1]; if (l && s <= l[1]) l[1] = Math.max(l[1], e); else merged.push([s, e]); }
    for (const [s, e] of merged) { if (s < at) continue; out += esc(src.slice(at, s)) + '<mark>' + esc(src.slice(s, e)) + '</mark>'; at = e; }
    return out + esc(src.slice(at));
  }
  const api = { mark, highlight, alternatives, terms, words, canon, stem };
  root.DTMarker = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
